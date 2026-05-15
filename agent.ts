import {FunctionTool, LlmAgent} from '@google/adk';
import {z} from 'zod';
import axios from 'axios';
import geoTz from 'geo-tz';
import { DateTime } from 'luxon';

const getCurrentTime = new FunctionTool({
    name: 'getCurrentime',
    description: 'Returns the current time in a specified city.',
    parameters: z.object({
    city: z.string().describe("The name of the city for which to retrieve the current time."),
  }),
   execute: async ({ city }) => {
    try {
      // 1. Get coordinates
      const response = await axios.get(
        'https://nominatim.openstreetmap.org/search',
        {
          params: {
            q: city,
            format: 'json',
            limit: 1,
          },
          headers: {
            'User-Agent': 'google-adk-time-agent',
          },
        }
      );

      if (!response.data.length) {
        return {
          status: 'error',
          report: `Could not find city: ${city}`,
        };
      }

      const place = response.data[0];

      const lat = parseFloat(place.lat);
      const lon = parseFloat(place.lon);

      // 2. Get timezone
      const timezone = geoTz.find(lat, lon)[0];

      // 3. Get current time
      const currentTime = DateTime.now()
        .setZone(timezone)
        .toFormat('hh:mm a ZZZZ');

      return {
        status: 'success',
        report: `The current time in ${city} is ${currentTime}`,
      };
    } catch (error) {
      return {
        status: 'error',
        report: `Failed to get time for ${city}`,
      };
    }
  },
});

export const rootAgent = new LlmAgent({
    name: 'hello_time_agent',
    model: 'gemini-flash-latest',
    description: 'Tells the current time in a specified  city.',
    instruction: `You are a helpful assistant that tells the current time in a city. Use the 'getCurrentTime' tool for this purpose.`,
    tools: [getCurrentTime],
})
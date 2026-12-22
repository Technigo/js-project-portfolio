import films from "../data/trailersData.json";
import SpentHoursTrailer from "./SpentHoursTrailer";
import VideoTrailer from "./VideoTrailer";

// A project shows a trailer when its JSON has "trailer": "<key>"
export const trailers = { spenthours: SpentHoursTrailer };

for (const [name, film] of Object.entries(films)) {
  trailers[name] = (props) => <VideoTrailer {...props} name={name} film={film} />;
}

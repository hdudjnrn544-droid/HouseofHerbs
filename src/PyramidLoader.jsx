// From Uiverse.io by andrew-demchenk0 - https://uiverse.io/andrew-demchenk0/orange-monkey-2
// MIT License, Copyright (c) andrew-demchenk0 (A)
import "./PyramidLoader.css";

export default function PyramidLoader() {
  return (
    <div className="herb-pyramid-loader" aria-hidden="true">
      <div className="herb-pyramid-wrapper">
        <span className="herb-pyramid-side herb-pyramid-side--one" />
        <span className="herb-pyramid-side herb-pyramid-side--two" />
        <span className="herb-pyramid-side herb-pyramid-side--three" />
        <span className="herb-pyramid-side herb-pyramid-side--four" />
        <span className="herb-pyramid-shadow" />
      </div>
    </div>
  );
}

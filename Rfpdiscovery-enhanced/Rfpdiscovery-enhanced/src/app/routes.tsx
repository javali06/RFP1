import { createBrowserRouter } from "react-router";
import { Overview } from "./screens/Overview";
import { Discovery } from "./screens/Discovery";
import { Analysis } from "./screens/Analysis";
import { Decision } from "./screens/Decision";
import { Completion } from "./screens/Completion";
import { PostCompletion } from "./screens/PostCompletion";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Overview },
      { path: "discovery", Component: Discovery },
      { path: "analysis", Component: Analysis },
      { path: "decision", Component: Decision },
      { path: "completion", Component: Completion },
      { path: "post-completion", Component: PostCompletion },
    ],
  },
]);

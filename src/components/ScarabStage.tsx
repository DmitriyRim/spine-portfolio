import { Component, lazy, Suspense } from "react";
import poster from "../assets/scarab.webp";

const ScarabPlayer = lazy(() => import("./ScarabPlayer"));
const still = (
  <img
    src={poster}
    style={{ width: "100%", height: "100%" }}
    loading="lazy"
    alt=""
  />
);

// Isolate failures in the optional WebGL runtime and its lazy import.
export class ScarabStage extends Component<{
  active: boolean;
  started: boolean;
}> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  private onFailure = () => this.setState({ failed: true });

  render() {
    if (!this.state.failed && this.props.started)
      return (
        <Suspense fallback={still}>
          <ScarabPlayer active={this.props.active} onFailure={this.onFailure}>
            {still}
          </ScarabPlayer>
        </Suspense>
      );
    return still;
  }
}

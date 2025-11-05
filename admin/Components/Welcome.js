import FSCheckoutButton from "../../../bpl-tools/Admin/FSCheckoutButton/FSCheckoutButton";
import Changelog from "../../../bpl-tools//Admin/Changelog/Changelog";
import Overview from "../../../bpl-tools/Admin/Overview/Overview";

import { changelogs } from "../utils/data";
import Button from "../../../bpl-tools/Components/Button/Button";

const Welcome = (props) => {
  const { isPremium } = props;

  return (
    <>
      <Overview {...props}>
        {!isPremium && <Button href="#pricing">Buy Now</Button>}
      </Overview>

      <Changelog changelogs={changelogs} {...props} />
    </>
  );
};
export default Welcome;

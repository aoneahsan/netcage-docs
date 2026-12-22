import type {ReactNode} from 'react';
import Copyright from '@theme-original/Footer/Copyright';
import type {Props} from '@theme/Footer/Copyright';
import LanguageControl from '@site/src/components/LanguageControl';
import styles from './styles.module.css';

/** The footer's last line: the language in use, then the credit. */
export default function LastLine(props: Props): ReactNode {
  return (
    <div className={styles.line}>
      <LanguageControl place="footer" />
      <Copyright {...props} />
    </div>
  );
}

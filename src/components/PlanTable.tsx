import type {ReactNode} from 'react';
import {PLANS, type Plan} from '@site/src/data/plans';
import {fill} from '@site/src/i18n/words';
import W from '@words/lists.json';

const money = (amount: number, plan: Plan): string => {
  const price = amount === 0 ? 'US$0' : `US$${amount.toFixed(2)}`;
  return plan.perPerson ? fill(W['plans.perPerson'], {price}) : price;
};

const people = ([from, to]: Plan['people']): string => (from === to ? String(from) : fill(W['plans.range'], {from, to}));

const ROWS: ReadonlyArray<readonly [label: string, cell: (plan: Plan) => string]> = [
  [W['plans.people'], (plan) => people(plan.people)],
  [W['plans.backups'], (plan) => String(plan.backupVersions)],
  [W['plans.icons'], (plan) => String(plan.customIcons)],
  [W['plans.packs'], (plan) => (plan.publishedPacks === null ? W['plans.noLimit'] : String(plan.publishedPacks))],
  [W['plans.messages'], (plan) => String(plan.messages)],
  [W['plans.questions'], (plan) => String(plan.questionsPerDay)],
  [W['plans.month'], (plan) => money(plan.monthly, plan)],
  [W['plans.year'], (plan) => money(plan.yearly, plan)],
];

/** Plus and Family keep their names in every language. */
const nameOf = ({name}: Plan): string => (name === 'Free' ? W['plans.free'] : name);

/** What each plan allows and costs, from `src/data/plans.ts`. */
export default function PlanTable(): ReactNode {
  return (
    <div className="tableWrapper">
      <table>
        <thead>
          <tr>
            <th scope="col">{W['plans.online']}</th>
            {PLANS.map((plan) => <th key={plan.name} scope="col">{nameOf(plan)}</th>)}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, cell]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {PLANS.map((plan) => <td key={plan.name}>{cell(plan)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

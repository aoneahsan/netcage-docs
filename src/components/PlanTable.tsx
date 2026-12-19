import type {ReactNode} from 'react';
import {PLANS, type Plan} from '@site/src/data/plans';

const money = (amount: number, plan: Plan): string =>
  amount === 0 ? 'US$0' : `US$${amount.toFixed(2)}${plan.perPerson ? ' a person' : ''}`;

const ROWS: ReadonlyArray<readonly [label: string, cell: (plan: Plan) => string]> = [
  ['People', (plan) => plan.people],
  ['Backup versions kept', (plan) => String(plan.backupVersions)],
  ['Custom icons stored', (plan) => String(plan.customIcons)],
  ['Published Cage Packs', (plan) => plan.publishedPacks],
  ['Ask NetCage questions a day', (plan) => String(plan.questionsPerDay)],
  ['Price a month', (plan) => money(plan.monthly, plan)],
  ['Price a year', (plan) => money(plan.yearly, plan)],
];

/** What each plan allows and costs, from `src/data/plans.ts`. */
export default function PlanTable(): ReactNode {
  return (
    <div className="tableWrapper">
      <table>
        <thead>
          <tr>
            <th scope="col">Online</th>
            {PLANS.map((plan) => <th key={plan.name} scope="col">{plan.name}</th>)}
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

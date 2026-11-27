import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { WeeklyOverviewComponent } from './weekly-overview.component';

describe('WeeklyOverviewComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeeklyOverviewComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders all 7 days of the week', () => {
    const fixture = TestBed.createComponent(WeeklyOverviewComponent);
    fixture.detectChanges();
    const cols = fixture.nativeElement.querySelectorAll('.week-grid .day-col');
    expect(cols.length).toBe(7);
  });

  it('links each strength day to its detail page', () => {
    const fixture = TestBed.createComponent(WeeklyOverviewComponent);
    fixture.detectChanges();
    const links: HTMLAnchorElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('a.tag[href^="/strength/"]')
    );
    expect(links.length).toBe(4);
    expect(links.map((a) => a.getAttribute('href'))).toContain('/strength/pecs-triceps');
    expect(links.map((a) => a.getAttribute('href'))).toContain('/strength/jambes');
  });

  it('keeps legs and running apart: no leg session on a run day or the day before one', () => {
    const fixture = TestBed.createComponent(WeeklyOverviewComponent);
    fixture.detectChanges();

    const plan = fixture.componentInstance.weekPlan;
    plan.forEach((day, i) => {
      if (day.strengthSessionId !== 'jambes') {
        return;
      }
      const next = plan[(i + 1) % 7];
      expect(day.cardio?.running).withContext(`${day.day} runs`).toBeFalsy();
      expect(next.cardio?.running).withContext(`${next.day} runs`).toBeFalsy();
    });
  });

  it("highlights exactly today's column, matching the computed day name", () => {
    const fixture = TestBed.createComponent(WeeklyOverviewComponent);
    fixture.detectChanges();
    const todayCols = fixture.nativeElement.querySelectorAll('.week-grid .day-col.is-today');
    expect(todayCols.length).toBe(1);
    expect(todayCols[0].textContent).toContain(fixture.componentInstance.today);
    expect(todayCols[0].textContent).toContain("Aujourd'hui");
  });

  it('links running days to the phases section without opening the counter', () => {
    const fixture = TestBed.createComponent(WeeklyOverviewComponent);
    fixture.detectChanges();

    const links: HTMLAnchorElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('.week-grid a.tag--running')
    );
    expect(links.length).toBe(3);

    for (const link of links) {
      const href = link.getAttribute('href') ?? '';
      expect(href).toContain('#phases');
      expect(href).not.toContain('session=today');
    }
  });

  it('shows accurate weekly session counts in the stats row', () => {
    const fixture = TestBed.createComponent(WeeklyOverviewComponent);
    fixture.detectChanges();

    // Paired with their labels rather than collected into a bag of strings, so a bare
    // toContain would pass even if two counts were swapped.
    const countFor = (labelFragment: string): string => {
      const tile = Array.from(
        fixture.nativeElement.querySelectorAll('.stat-tile') as NodeListOf<HTMLElement>
      ).find((t) => t.querySelector('.stat-tile__label')?.textContent?.includes(labelFragment));
      return tile?.querySelector('.stat-tile__value')?.textContent?.trim() ?? '';
    };

    expect(countFor('muscu')).toBe('4');
    expect(countFor('course')).toBe('3');
    expect(countFor('natation')).toBe('2');
  });
});

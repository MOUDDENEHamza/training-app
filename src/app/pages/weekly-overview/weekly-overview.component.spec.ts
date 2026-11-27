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

  it('schedules strength Mon/Tue/Thu/Sat and runs Mon/Wed/Sun', () => {
    const fixture = TestBed.createComponent(WeeklyOverviewComponent);
    fixture.detectChanges();

    const plan = fixture.componentInstance.weekPlan;
    const daysWhere = (predicate: (d: (typeof plan)[number]) => boolean) =>
      plan.filter(predicate).map((d) => d.day);

    expect(daysWhere((d) => !!d.strengthSessionId)).toEqual(['Lundi', 'Mardi', 'Jeudi', 'Samedi']);
    expect(daysWhere((d) => !!d.cardio?.running)).toEqual(['Lundi', 'Mercredi', 'Dimanche']);
    expect(plan.find((d) => d.day === 'Lundi')?.strengthSessionId).toBe('pecs-triceps');
    expect(plan.find((d) => d.day === 'Jeudi')?.strengthSessionId).toBe('jambes');
    expect(plan.find((d) => d.day === 'Samedi')?.strengthSessionId).toBe('epaules');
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

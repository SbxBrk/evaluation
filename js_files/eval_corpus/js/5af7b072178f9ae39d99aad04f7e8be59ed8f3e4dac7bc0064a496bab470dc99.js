
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    Object.defineProperty(v2, Symbol.toPrimitive, { enumerable: true, value: f1 });
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f1();
FuzzerInjectionPoint(7);
const v7 = constructor(constructor, constructor, constructor, 536870889, constructor);
FuzzerInjectionPoint(8);
const v9 = v7.Intl.DurationFormat;
FuzzerInjectionPoint(9);
v9.hours = 536870889;
FuzzerInjectionPoint(10);
v9.years = v5;
FuzzerInjectionPoint(11);
const v10 = new v9(v5, v5, v7, f1, f1);
FuzzerInjectionPoint(12);
try { v10.format(v9); } catch (e) {}
FuzzerInjectionPoint(13);
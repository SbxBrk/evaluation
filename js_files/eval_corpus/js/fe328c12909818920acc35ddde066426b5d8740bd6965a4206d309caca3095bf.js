
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    /[-123]/msgiy;
FuzzerInjectionPoint(4);
    this.b = -1584672705;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = new F0();
FuzzerInjectionPoint(7);
const v9 = { 2898: F0, 11: v8, b: v8 };
FuzzerInjectionPoint(8);
const v22 = { ...v8, ...v9 };
FuzzerInjectionPoint(9);
Math.exp("003");
FuzzerInjectionPoint(10);
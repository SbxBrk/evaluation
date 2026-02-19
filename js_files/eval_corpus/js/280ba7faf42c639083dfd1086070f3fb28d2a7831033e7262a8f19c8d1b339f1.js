
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870889,10,4096,-2147483648];
FuzzerInjectionPoint(2);
const v1 = [-61208,-163158328];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    ([...v1]).w0();
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = Symbol.matchAll;
FuzzerInjectionPoint(8);
v0[v6] = f2;
FuzzerInjectionPoint(9);
function f7() {
FuzzerInjectionPoint(10);
    return v6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v8 = f7.toString();
FuzzerInjectionPoint(13);
try { v8.matchAll(v0); } catch (e) {}
FuzzerInjectionPoint(14);
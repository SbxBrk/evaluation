
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /1/mvsgi;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return 0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new Proxy(v0, { getOwnPropertyDescriptor: f2 });
FuzzerInjectionPoint(6);
try { v5.hasOwnProperty(); } catch (e) {}
FuzzerInjectionPoint(7);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(122);
FuzzerInjectionPoint(2);
const v3 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(3);
const v4 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(4);
const v5 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(5);
function f7(a8, a9) {
FuzzerInjectionPoint(6);
    Object.defineProperty(a8, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(7);
    return { 3: v4, [v2]: v3, __proto__: v2, ...v5 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7(v5);
FuzzerInjectionPoint(10);
f7(v2);
FuzzerInjectionPoint(11);
f7(v3);
FuzzerInjectionPoint(12);
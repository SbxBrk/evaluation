
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(3);
    Object.defineProperty(v3, 2147483649, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = Symbol.species;
FuzzerInjectionPoint(7);
Symbol[v5] = f1;
FuzzerInjectionPoint(8);
const v6 = [v5,v5,v5];
FuzzerInjectionPoint(9);
v6.constructor = Symbol;
FuzzerInjectionPoint(10);
try { v6.concat(); } catch (e) {}
FuzzerInjectionPoint(11);
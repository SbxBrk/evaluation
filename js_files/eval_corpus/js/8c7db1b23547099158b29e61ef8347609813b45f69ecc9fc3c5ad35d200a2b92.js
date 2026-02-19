
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /WR7(?:ab|cde)/mdy;
FuzzerInjectionPoint(2);
const v1 = [v0,v0,v0,v0];
FuzzerInjectionPoint(3);
v1.enumerable = v0;
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    a3.get = f2;
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = new Proxy(v1, { getOwnPropertyDescriptor: f2 });
FuzzerInjectionPoint(9);
try { v8.splice(f2); } catch (e) {}
FuzzerInjectionPoint(10);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = f0.length;
FuzzerInjectionPoint(5);
const v3 = [252245.25675469032,0.19487548234702645];
FuzzerInjectionPoint(6);
v3[Symbol.toPrimitive] = v1;
FuzzerInjectionPoint(7);
const v5 = { ...v3 };
FuzzerInjectionPoint(8);
try { ("63515").lastIndexOf(v5); } catch (e) {}
FuzzerInjectionPoint(9);
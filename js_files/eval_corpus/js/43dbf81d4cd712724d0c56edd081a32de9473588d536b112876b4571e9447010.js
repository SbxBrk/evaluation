
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [17631,59285,9007199254740990];
FuzzerInjectionPoint(5);
const v11 = new Int16Array(v2.unshift(f0), 0, 2);
FuzzerInjectionPoint(6);
const t5 = v11.constructor;
FuzzerInjectionPoint(7);
new t5(v2);
FuzzerInjectionPoint(8);
/[x]*/mudsg;
FuzzerInjectionPoint(9);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 406179702;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(5);
const v5 = new Proxy(v2, { getOwnPropertyDescriptor: f1 });
FuzzerInjectionPoint(6);
try { v5.push(); } catch (e) {}
FuzzerInjectionPoint(7);
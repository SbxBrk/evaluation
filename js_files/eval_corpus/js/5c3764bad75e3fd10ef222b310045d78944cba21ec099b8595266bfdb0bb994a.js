
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [3.0,0.0,810.0640709562683,-3.972152698140956,-1.1840033384517968e+308,NaN,-2.102702145428341];
FuzzerInjectionPoint(2);
v2.reverse().push(13386);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return 1000.0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v2, 1310, { get: f5 });
FuzzerInjectionPoint(7);
const v7 = new Int16Array(v2);
FuzzerInjectionPoint(8);
v7.toSorted();
FuzzerInjectionPoint(9);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 40111;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [4,1173984359,-65537,536870888,-37483,2147483647,2028191938];
FuzzerInjectionPoint(5);
const v3 = {};
FuzzerInjectionPoint(6);
v3.has = f1;
FuzzerInjectionPoint(7);
const v5 = new Proxy(v2, v3);
FuzzerInjectionPoint(8);
v5.indexOf();
FuzzerInjectionPoint(9);
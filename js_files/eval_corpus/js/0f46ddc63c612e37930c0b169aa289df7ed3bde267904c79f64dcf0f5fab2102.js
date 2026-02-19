
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435439,9007199254740992,-12,7,52412,13,65537,-4294967295,-65535];
FuzzerInjectionPoint(2);
const v1 = [9007199254740990,4,-42746,3,0,179736109,128,1073741824];
FuzzerInjectionPoint(3);
function F2(a4) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    Number.parseInt(a4, 16);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F2(v0);
FuzzerInjectionPoint(8);
new F2(v1);
FuzzerInjectionPoint(9);
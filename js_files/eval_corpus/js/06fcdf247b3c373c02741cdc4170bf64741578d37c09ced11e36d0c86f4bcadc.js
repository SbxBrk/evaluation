
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741823,9007199254740992,7,-141378117,987535013,1300139314];
FuzzerInjectionPoint(2);
const v1 = [2114523456];
FuzzerInjectionPoint(3);
const v5 = d8.serializer.serialize;
FuzzerInjectionPoint(4);
v1[-1249256564] = v5;
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    v1.reduceRight(v5, v0);
FuzzerInjectionPoint(7);
} catch(e7) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
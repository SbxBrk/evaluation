
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    const v4 = [268435456,1029167494,268435456,-1,-5163,1000];
FuzzerInjectionPoint(5);
    v4.length = 3698;
FuzzerInjectionPoint(6);
    return v4.indexOf(1000.0, v4);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C1.valueOf = f2;
FuzzerInjectionPoint(9);
const v8 = new Date(1000.0);
FuzzerInjectionPoint(10);
v8.setUTCHours(C1);
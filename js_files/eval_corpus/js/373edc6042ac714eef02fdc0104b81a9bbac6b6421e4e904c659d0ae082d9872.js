
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = [65537,1,257,256,-12,65537,-2147483649,65537,5,37837];
FuzzerInjectionPoint(2);
[v1,Date] = v1;
FuzzerInjectionPoint(3);
class C3 extends Date.constructor {

    [v1];

}
FuzzerInjectionPoint(6);
new C3();
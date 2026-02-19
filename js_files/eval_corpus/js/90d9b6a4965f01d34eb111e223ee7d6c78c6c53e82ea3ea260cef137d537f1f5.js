
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [65535n,65535n,65535n,65535n];
FuzzerInjectionPoint(2);
v1[65535] = v1;
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    (65535n)[a5];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C2.constructor = f3;
FuzzerInjectionPoint(9);
const v7 = C2.constructor;
FuzzerInjectionPoint(10);
const v8 = new v7(v7, 65535n, v1);
FuzzerInjectionPoint(11);
v8.constructor(v8, v1);
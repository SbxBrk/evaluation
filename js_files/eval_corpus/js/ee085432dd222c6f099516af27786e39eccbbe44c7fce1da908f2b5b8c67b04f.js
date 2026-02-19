
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Date {

}
FuzzerInjectionPoint(3);
const v3 = new C2();
FuzzerInjectionPoint(4);
v3.length = v3;
FuzzerInjectionPoint(5);
v3[Symbol.isConcatSpreadable] = -2.2250738585072014e-308;
FuzzerInjectionPoint(6);
([-4.0,531889.5402052165,-4.682995325069846e+307,1.0,-3.4243003989999455e+307,2.2250738585072014e-308]).concat(v3);
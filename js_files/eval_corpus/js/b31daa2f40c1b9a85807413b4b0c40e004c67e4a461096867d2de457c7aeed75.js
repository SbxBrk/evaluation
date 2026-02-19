
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Date {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).call();
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
C2.toString = f3;
FuzzerInjectionPoint(8);
const v8 = new C2();
FuzzerInjectionPoint(9);
v8.length = C2;
FuzzerInjectionPoint(10);
v8[Symbol.isConcatSpreadable] = -2.2250738585072014e-308;
FuzzerInjectionPoint(11);
const v11 = [-4.0,531889.5402052165,-4.682995325069846e+307,1.0,-3.4243003989999455e+307,2.2250738585072014e-308];
FuzzerInjectionPoint(12);
try { v11.concat(v8); } catch (e) {}
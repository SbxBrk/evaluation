
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 9223372036854775807;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C6 extends Date {

}
FuzzerInjectionPoint(6);
C6[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(7);
const v9 = new C6();
FuzzerInjectionPoint(8);
v9.length = C6;
FuzzerInjectionPoint(9);
v9[Symbol.isConcatSpreadable] = -2.2250738585072014e-308;
FuzzerInjectionPoint(10);
const v11 = [-4.0,531889.5402052165,-4.682995325069846e+307,1.0,-3.4243003989999455e+307,2.2250738585072014e-308];
FuzzerInjectionPoint(11);
try { v11.concat(v9); } catch (e) {}
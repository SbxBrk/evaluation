
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
new C1();
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    const v8 = -1000000.0 + 0.9465582471935173;
FuzzerInjectionPoint(6);
    const t5 = {};
FuzzerInjectionPoint(7);
    t5.h = C1;
FuzzerInjectionPoint(8);
    const v10 = {};
FuzzerInjectionPoint(9);
    v10.h = C1;
FuzzerInjectionPoint(10);
    v10.a = v8;
FuzzerInjectionPoint(11);
    const v11 = {};
FuzzerInjectionPoint(12);
    v11.h = C1;
FuzzerInjectionPoint(13);
    v11.a = v8;
FuzzerInjectionPoint(14);
    v11.g = "Z";
FuzzerInjectionPoint(15);
    const t14 = {};
FuzzerInjectionPoint(16);
    t14.h = C1;
FuzzerInjectionPoint(17);
    let v13 = -1.0;
FuzzerInjectionPoint(18);
    v13--;
FuzzerInjectionPoint(19);
    9007199254740992n * ~9007199254740992n;
FuzzerInjectionPoint(20);
    -1000000.0 % v8;
FuzzerInjectionPoint(21);
    1073741824 + v8;
FuzzerInjectionPoint(22);
    return -1000000.0;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v21 = gc();
FuzzerInjectionPoint(25);
f5(f5);
FuzzerInjectionPoint(26);
f5(v21);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(28);
f5(f5);
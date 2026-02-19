
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return { [a4]: a4 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2(129n, 4294967297n);
FuzzerInjectionPoint(5);
f2(4294967297n, f2(129n, f2));
FuzzerInjectionPoint(6);
const v9 = {};
FuzzerInjectionPoint(7);
v9.h = v9;
FuzzerInjectionPoint(8);
const v10 = {};
FuzzerInjectionPoint(9);
v10.d = v10;
FuzzerInjectionPoint(10);
class C11 extends f2 {

}
FuzzerInjectionPoint(12);
new C11();
FuzzerInjectionPoint(13);
const v13 = {};
FuzzerInjectionPoint(14);
v13.e = v13;
FuzzerInjectionPoint(15);
const v15 = d8.serializer;
FuzzerInjectionPoint(16);
const t15 = v15.serialize;
FuzzerInjectionPoint(17);
const v17 = t15(v13);
FuzzerInjectionPoint(18);
v13[536870888] = C11;
FuzzerInjectionPoint(19);
v15.deserialize(v17);
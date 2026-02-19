
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
268435440 + 268435440;
FuzzerInjectionPoint(2);
let v7 = -16;
FuzzerInjectionPoint(3);
v7++;
FuzzerInjectionPoint(4);
class C9 {

    constructor(a11, a12, a13) {
FuzzerInjectionPoint(6);
    }

    #c = -7462;

}
FuzzerInjectionPoint(9);
Math.imul();
FuzzerInjectionPoint(10);
Math.cbrt();
FuzzerInjectionPoint(11);
Math.tan();
FuzzerInjectionPoint(12);
new C9(-2, 268435456, v7);
FuzzerInjectionPoint(13);
const v20 = C9.constructor;
FuzzerInjectionPoint(14);
try { v20(-4096, -2, -4096); } catch (e) {}
FuzzerInjectionPoint(15);
const v22 = new C9(268435440, -2, v7);
FuzzerInjectionPoint(16);
const v23 = v22?.constructor;
FuzzerInjectionPoint(17);
let v24;
FuzzerInjectionPoint(18);
try { v24 = v23(C9, C9, v22); } catch (e) {}
FuzzerInjectionPoint(19);
new C9(-4096, 268435456, v24);
FuzzerInjectionPoint(20);
-1073741825n;
FuzzerInjectionPoint(21);
class C30 {

}
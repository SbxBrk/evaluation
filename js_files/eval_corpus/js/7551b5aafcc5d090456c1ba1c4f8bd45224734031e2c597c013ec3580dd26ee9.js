
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
268435440 + 268435440;
FuzzerInjectionPoint(3);
let v8 = -16;
FuzzerInjectionPoint(4);
v8++;
FuzzerInjectionPoint(5);
class C10 {

    constructor(a12, a13, a14) {
FuzzerInjectionPoint(7);
        Math.imul(a14, 9223372036854775807);
FuzzerInjectionPoint(8);
        Math.cbrt();
FuzzerInjectionPoint(9);
        Math.tan(9223372036854775807);
FuzzerInjectionPoint(10);
    }

    static [WeakMap];

    #c = -7462;

}
FuzzerInjectionPoint(14);
const v21 = new C10(-2, 268435456, v8);
FuzzerInjectionPoint(15);
const v22 = v21?.constructor;
FuzzerInjectionPoint(16);
try { v22(-4096, -2, -4096); } catch (e) {}
FuzzerInjectionPoint(17);
const v24 = new C10(268435440, -2, v8);
FuzzerInjectionPoint(18);
const v25 = v24?.constructor;
FuzzerInjectionPoint(19);
try { v25(C10, C10, v24); } catch (e) {}
FuzzerInjectionPoint(20);
new C10(-4096, 268435456, 268435440);
FuzzerInjectionPoint(21);
1073741824n ^ 1073741824n;
FuzzerInjectionPoint(22);
-1073741825n;
FuzzerInjectionPoint(23);
class C33 {

}
FuzzerInjectionPoint(25);
("function").normalize("NFKC");
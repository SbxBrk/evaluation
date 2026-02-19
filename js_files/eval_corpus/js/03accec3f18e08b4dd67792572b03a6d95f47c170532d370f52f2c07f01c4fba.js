
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    valueOf(a5, a6) {
FuzzerInjectionPoint(3);
        const v8 = Symbol.dispose;
FuzzerInjectionPoint(4);
        v8[v8];
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    }

    b;

    static 14 = 4096n;

    [4096n];

    1073741824 = -43764n;

    64;

}
FuzzerInjectionPoint(13);
const v10 = new C3();
FuzzerInjectionPoint(14);
new C3();
FuzzerInjectionPoint(15);
new C3();
FuzzerInjectionPoint(16);
function f13() {
FuzzerInjectionPoint(17);
    return C3;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v16 = new Array(2175);
FuzzerInjectionPoint(20);
function f17() {
FuzzerInjectionPoint(21);
    const v18 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(22);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(23);
        v16.length ||= 2175;
FuzzerInjectionPoint(24);
        v10.a = v19;
FuzzerInjectionPoint(25);
        Object.defineProperty(v18, -2, { get: Array, set: f13 });
FuzzerInjectionPoint(26);
        !v18;
FuzzerInjectionPoint(27);
        [-53112,128,19342,3,268435439,6,9223372036854775807];
FuzzerInjectionPoint(28);
        [4096,6,44652];
FuzzerInjectionPoint(29);
        [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(30);
        v19++;
FuzzerInjectionPoint(31);
        new ArrayBuffer(v19, ArrayBuffer);
FuzzerInjectionPoint(32);
        const v27 = v18[v19];
FuzzerInjectionPoint(33);
        const v28 = v27 != v27;
FuzzerInjectionPoint(34);
        [-9007199254740992,1000,0,9];
FuzzerInjectionPoint(35);
        v18 ** undefined;
FuzzerInjectionPoint(36);
        v28 || v28;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    return f17;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f17();
FuzzerInjectionPoint(41);
f17();
FuzzerInjectionPoint(42);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(43);
f17();
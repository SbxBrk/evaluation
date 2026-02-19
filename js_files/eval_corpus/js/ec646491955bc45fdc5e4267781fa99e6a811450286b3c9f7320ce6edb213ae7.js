
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
    new Uint8ClampedArray(C1);
FuzzerInjectionPoint(7);
    const v9 = 3.0 ?? a4;
FuzzerInjectionPoint(8);
    for (let i13 = 0, i14 = 10;

        (() => {
FuzzerInjectionPoint(10);
            const v15 = i13 < i14;
FuzzerInjectionPoint(11);
            v15 || v15;
FuzzerInjectionPoint(12);
            return v15;
FuzzerInjectionPoint(13);
        })();

        i14--) {
FuzzerInjectionPoint(15);
        Reflect.construct(f2, Reflect).constructor();
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const t16 = "maxByteLength";
FuzzerInjectionPoint(18);
    t16[11] = a5;
FuzzerInjectionPoint(19);
    function F25(a27, a28, a29, a30) {
FuzzerInjectionPoint(20);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
        a28 >>> a28;
FuzzerInjectionPoint(22);
        this.g = v9;
FuzzerInjectionPoint(23);
        this.e = a30;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    F25.length = F25;
FuzzerInjectionPoint(26);
    new F25(C1, a5);
FuzzerInjectionPoint(27);
    new F25(C1, a4);
FuzzerInjectionPoint(28);
    a4--;
FuzzerInjectionPoint(29);
    class C37 {

        static {
FuzzerInjectionPoint(31);
            Number(this);
FuzzerInjectionPoint(32);
            C37[2629654371] = false;
FuzzerInjectionPoint(33);
            for (const v40 in this) {
FuzzerInjectionPoint(34);
                v40.split;
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
        }

    }
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v42 = f3(f3);
FuzzerInjectionPoint(40);
const v43 = f3();
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(42);
f3(v42, v43, f2);
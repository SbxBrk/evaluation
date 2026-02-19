
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return C3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    const v10 = 3.0 ?? a7;
FuzzerInjectionPoint(8);
    for (let i14 = 0, i15 = 10; i14 < i15; i14++, i15--) {
FuzzerInjectionPoint(9);
        Reflect.construct(f4, [], C3);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v26 = v10 ?? a7;
FuzzerInjectionPoint(12);
    const t10 = "maxByteLength";
FuzzerInjectionPoint(13);
    t10[11] = a8;
FuzzerInjectionPoint(14);
    function F27(a29, a30, a31, a32) {
FuzzerInjectionPoint(15);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
        this.g = v10;
FuzzerInjectionPoint(17);
        this.e = a32;
FuzzerInjectionPoint(18);
        this.h = a31;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    new F27(-777274987, 1.3856912916520776e+307, v26, C3);
FuzzerInjectionPoint(21);
    new F27(C3, -1e-15, 3.0, C3);
FuzzerInjectionPoint(22);
    new F27(C3, a7, 1.3856912916520776e+307, 1.3856912916520776e+307);
FuzzerInjectionPoint(23);
    Number.isNaN(a7--);
FuzzerInjectionPoint(24);
    a9 ?? a9;
FuzzerInjectionPoint(25);
    class C41 {

        static {
FuzzerInjectionPoint(27);
            Number(this);
FuzzerInjectionPoint(28);
            %PrepareFunctionForOptimization(Number);
FuzzerInjectionPoint(29);
            Number(this);
FuzzerInjectionPoint(30);
            Number(this);
FuzzerInjectionPoint(31);
            %OptimizeFunctionOnNextCall(Number);
FuzzerInjectionPoint(32);
            Number(this);
FuzzerInjectionPoint(33);
            C41[2629654371] = false;
FuzzerInjectionPoint(34);
            for (const v47 in this) {
FuzzerInjectionPoint(35);
                const v48 = v47.split;
FuzzerInjectionPoint(36);
                try { new v48(); } catch (e) {}
FuzzerInjectionPoint(37);
            }
FuzzerInjectionPoint(38);
        }

    }
FuzzerInjectionPoint(40);
    C41.name = C41;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
const v50 = f6();
FuzzerInjectionPoint(43);
f6();
FuzzerInjectionPoint(44);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(45);
f6(v50, f4, f6);
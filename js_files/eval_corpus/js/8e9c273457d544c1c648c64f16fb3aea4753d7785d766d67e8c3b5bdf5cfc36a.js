
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v11 = [Uint16Array];
FuzzerInjectionPoint(2);
class C12 {

}
FuzzerInjectionPoint(4);
class C14 {

}
FuzzerInjectionPoint(6);
class C16 extends C14 {

    constructor(a18, a19) {
FuzzerInjectionPoint(8);
        function f20(a21, a22) {
FuzzerInjectionPoint(9);
            async function* f23(a24, a25, a26) {
FuzzerInjectionPoint(10);
                C12[3154] = v11;
FuzzerInjectionPoint(11);
                let v27 = -2.220446049250313e-16;
FuzzerInjectionPoint(12);
                ++v27;
FuzzerInjectionPoint(13);
                C16.f -= a24;
FuzzerInjectionPoint(14);
                function f30() {
FuzzerInjectionPoint(15);
                    return f30;
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
                function f33() {
FuzzerInjectionPoint(18);
                    return a26;
FuzzerInjectionPoint(19);
                }
FuzzerInjectionPoint(20);
                const v36 = new v27();
FuzzerInjectionPoint(21);
                function F38(a40, a41) {
FuzzerInjectionPoint(22);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
                }
FuzzerInjectionPoint(24);
                const v42 = F38("P", "-53153");
FuzzerInjectionPoint(25);
                new F38("cuJD", "P");
FuzzerInjectionPoint(26);
                const v44 = new F38("P", "cuJD");
FuzzerInjectionPoint(27);
                function f46() {
FuzzerInjectionPoint(28);
                    return v36;
FuzzerInjectionPoint(29);
                }
FuzzerInjectionPoint(30);
                function f47(a48, a49, a50, a51) {
FuzzerInjectionPoint(31);
                    const v52 = { deleteProperty: f46, get: f30, has: f33 };
FuzzerInjectionPoint(32);
                    return "p";
FuzzerInjectionPoint(33);
                }
FuzzerInjectionPoint(34);
                f47(v42, v44, "wufeV", v44);
FuzzerInjectionPoint(35);
                await 9007199254740992n;
FuzzerInjectionPoint(36);
                yield a18;
FuzzerInjectionPoint(37);
                return a25;
FuzzerInjectionPoint(38);
            }
FuzzerInjectionPoint(39);
            f23();
FuzzerInjectionPoint(40);
            return 122;
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        Worker(f20);
FuzzerInjectionPoint(43);
    }

}
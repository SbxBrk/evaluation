
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f8() {
FuzzerInjectionPoint(4);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
                ("HJm").startsWith("HJm");
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            const v13 = /abc?/musg;
FuzzerInjectionPoint(8);
            const v14 = /W/dsgi;
FuzzerInjectionPoint(9);
            const v15 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(10);
            function f16(a17, a18) {
FuzzerInjectionPoint(11);
                function F19(a21, a22, a23) {
FuzzerInjectionPoint(12);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
                    this.f = a22.dotAll;
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
                const v25 = new F19(v13, a18);
FuzzerInjectionPoint(16);
                v25.f.dotAll;
FuzzerInjectionPoint(17);
                return v25;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            Object.defineProperty(f16, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(20);
            f16(v14, v14);
FuzzerInjectionPoint(21);
            f16(v13, f16);
FuzzerInjectionPoint(22);
            return f16(v15, v13);
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        const v33 = {

            ..."-256",

            get g() {
FuzzerInjectionPoint(27);
                return this;
FuzzerInjectionPoint(28);
            },

        };
FuzzerInjectionPoint(30);
        f8();
FuzzerInjectionPoint(31);
        return a6;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    f4();
FuzzerInjectionPoint(34);
    f4(f0, f0, a3);
FuzzerInjectionPoint(35);
    return a1;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v37 = f0(f0, f0, f0);
FuzzerInjectionPoint(38);
const v38 = f0();
FuzzerInjectionPoint(39);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(40);
f0(f0, v37, v38);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date();
FuzzerInjectionPoint(2);
/a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(3);
const v3 = /a{0}5y1yWu/dvi;
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    a5.b = a5;
FuzzerInjectionPoint(6);
    a5.dotAll = a5;
FuzzerInjectionPoint(7);
    a5.unicodeSets = a5;
FuzzerInjectionPoint(8);
    const v20 = {

        m(a7, a8, a9) {
FuzzerInjectionPoint(10);
            const v10 = this?.m;
FuzzerInjectionPoint(11);
            try { new v10(a8, v3, a7); } catch (e) {}
FuzzerInjectionPoint(12);
            try { a7.m(a9, a8, a9); } catch (e) {}
FuzzerInjectionPoint(13);
            const v13 = a7.dotAll;
FuzzerInjectionPoint(14);
            v13 ?? v13;
FuzzerInjectionPoint(15);
            for (const v15 of a9) {
FuzzerInjectionPoint(16);
                function f16() {
FuzzerInjectionPoint(17);
                    return v1;
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            a7.multiline;
FuzzerInjectionPoint(21);
            for (let v18 = 0; v18 < 32; v18++) {
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            return a5;
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v20.m();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
try { f4(Date); } catch (e) {}
FuzzerInjectionPoint(29);
class C24 {

    static {
FuzzerInjectionPoint(31);
        this.toString().substring(Date);
FuzzerInjectionPoint(32);
    }

}
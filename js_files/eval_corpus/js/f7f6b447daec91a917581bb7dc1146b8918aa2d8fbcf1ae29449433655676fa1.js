
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v12 = {

        m(a6, a7) {
FuzzerInjectionPoint(4);
            function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
                return 14656;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            return 14656;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v12;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f3(f3);
FuzzerInjectionPoint(13);
const v14 = f3();
FuzzerInjectionPoint(14);
try { v14.isPrototypeOf(-2); } catch (e) {}
FuzzerInjectionPoint(15);
const v16 = f3(-2);
FuzzerInjectionPoint(16);
v16.o = v13;
FuzzerInjectionPoint(17);
function f18() {
FuzzerInjectionPoint(18);
    return f18;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
class C19 {

    #f = -2;

    static {
FuzzerInjectionPoint(23);
        this[-2] = this;
FuzzerInjectionPoint(24);
        !(delete this[-2]);
FuzzerInjectionPoint(25);
        let v23;
FuzzerInjectionPoint(26);
        try { v23 = this.toUTCString(-2, f3, v13); } catch (e) {}
FuzzerInjectionPoint(27);
        v23 ?? v23;
FuzzerInjectionPoint(28);
    }

    #c;

    static c;

    8;

    static 3677;

    [v16] = v14;

    g = -2;

}

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        v5 * v5;
FuzzerInjectionPoint(8);
        class C7 {

            static {
FuzzerInjectionPoint(10);
                let v9;
FuzzerInjectionPoint(11);
                try { v9 = this(); } catch (e) {}
FuzzerInjectionPoint(12);
                v9?.constructor;
FuzzerInjectionPoint(13);
            }

        }
FuzzerInjectionPoint(15);
        v4[v5];
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f3.e = f3;
FuzzerInjectionPoint(18);
    [f3];
FuzzerInjectionPoint(19);
    return a1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v13 = f0();
FuzzerInjectionPoint(22);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(24);
        this.e();
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
    }

    e = f0;

}
FuzzerInjectionPoint(29);
new C14(f0, v13);
FuzzerInjectionPoint(30);
new C14(v13, v13);
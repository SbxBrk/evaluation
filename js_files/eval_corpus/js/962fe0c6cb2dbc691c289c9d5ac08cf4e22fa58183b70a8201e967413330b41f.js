
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000000000.0,-1000000000000.0,-5.773950741459421,-3.0,1000000000000.0,0.05291944639237567,287.93239572479956,-4.0,-0.0,735.7516671124483];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return a3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C6 {

        constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
            const v12 = this.constructor;
FuzzerInjectionPoint(9);
            let v13;
FuzzerInjectionPoint(10);
            try { v13 = new v12(a8, f5, v12, C6, f5); } catch (e) {}
FuzzerInjectionPoint(11);
            this.constructor = f5;
FuzzerInjectionPoint(12);
            const v14 = this.constructor;
FuzzerInjectionPoint(13);
            function f15() {
FuzzerInjectionPoint(14);
                function f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(15);
                    'use strict';
FuzzerInjectionPoint(16);
                    v13 = a20;
FuzzerInjectionPoint(17);
                    return "construct";
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
                return f16;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            let v21;
FuzzerInjectionPoint(22);
            try { v21 = new v14(); } catch (e) {}
FuzzerInjectionPoint(23);
            v21.length;
FuzzerInjectionPoint(24);
        }

    }
FuzzerInjectionPoint(26);
    const v23 = new C6(v1, "construct", a4, "construct");
FuzzerInjectionPoint(27);
    return v23;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f2(v1, "construct");
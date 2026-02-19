
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [27100,3260,5];
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        function f5(a6) {
FuzzerInjectionPoint(5);
            return a2;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        if (!(v3 == f4)) {
FuzzerInjectionPoint(8);
            a = f5;
FuzzerInjectionPoint(9);
            const v9 = [-1000000.0,-4.0,0.8001481853982213,NaN,-1.2588228100373335,NaN,4.790138581879706,0.37294717680582157,-4.0];
FuzzerInjectionPoint(10);
            const v10 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(11);
            const v11 = [-Infinity,8.72776997471745e+307,3.0];
FuzzerInjectionPoint(12);
            const v12 = [v11,v10,v11];
FuzzerInjectionPoint(13);
            [[v10,v10,v12,v11,v12],v9];
FuzzerInjectionPoint(14);
            new Int8Array(65535);
FuzzerInjectionPoint(15);
            const v21 = new Uint32Array(16);
FuzzerInjectionPoint(16);
            v21[2418] &&= 65535;
FuzzerInjectionPoint(17);
            class C22 {

            }
FuzzerInjectionPoint(19);
            function f23(a24, a25) {
FuzzerInjectionPoint(20);
                return a25;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        return f5;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f4();
FuzzerInjectionPoint(26);
    return a2;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v27 = f0();
FuzzerInjectionPoint(29);
class C28 {

    constructor(a30, a31) {
FuzzerInjectionPoint(31);
        this.e(a31, f0, a31, f0, f0);
FuzzerInjectionPoint(32);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(33);
        f0();
FuzzerInjectionPoint(34);
    }

    e = f0;

}
FuzzerInjectionPoint(37);
new C28(C28, v27);
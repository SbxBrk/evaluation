
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = [27100,3260,5];
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        function f6(a7) {
FuzzerInjectionPoint(6);
            return f5;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        if (!(v4 == f5)) {
FuzzerInjectionPoint(9);
            a = f6;
FuzzerInjectionPoint(10);
            const v10 = [-1000000.0,-4.0,0.8001481853982213,NaN,-1.2588228100373335,NaN,4.790138581879706,0.37294717680582157,-4.0];
FuzzerInjectionPoint(11);
            const v11 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(12);
            const v12 = [-Infinity,8.72776997471745e+307,3.0];
FuzzerInjectionPoint(13);
            const v13 = [v12,v11,v12];
FuzzerInjectionPoint(14);
            [[v11,v11,v13,v12,v13],v10];
FuzzerInjectionPoint(15);
            new Int8Array(65535);
FuzzerInjectionPoint(16);
            const v22 = new Uint32Array(16);
FuzzerInjectionPoint(17);
            v22[2418] &&= 65535;
FuzzerInjectionPoint(18);
            class C23 {

            }
FuzzerInjectionPoint(20);
            function f24(a25, a26) {
FuzzerInjectionPoint(21);
                return 65535;
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        return a3;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f5();
FuzzerInjectionPoint(27);
    f5();
FuzzerInjectionPoint(28);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(29);
    f5();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
new F0();
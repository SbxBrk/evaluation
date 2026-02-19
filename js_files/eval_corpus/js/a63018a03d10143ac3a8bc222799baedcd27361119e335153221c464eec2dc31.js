
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = a1 >>> a1;
FuzzerInjectionPoint(3);
    let v3 = v2 * v2;
FuzzerInjectionPoint(4);
    v3++;
FuzzerInjectionPoint(5);
    const v5 = [-1000.0,918399.0803360892,52063.30225506611,-1000000.0,3.0,-1000000000.0,-1.287107812130606e+308,-649.2595174083544,358823.34471388557,-9.44757048503149];
FuzzerInjectionPoint(6);
    try { v5.map(v2); } catch (e) {}
FuzzerInjectionPoint(7);
    const v7 = [-Infinity,-866493.8562424364,0.2302026567827078,-1e-15,6.825610760069894e+306,5.587008465932311e+307,4.0,-1000.0,1000000000000.0];
FuzzerInjectionPoint(8);
    const v8 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(9);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
        a12[0] = a12;
FuzzerInjectionPoint(11);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(12);
            try { a15.every(); } catch (e) {}
FuzzerInjectionPoint(13);
            let v19;
FuzzerInjectionPoint(14);
            try { v19 = a16.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(15);
            v19 ?? v19;
FuzzerInjectionPoint(16);
            a15.g = Uint8Array;
FuzzerInjectionPoint(17);
            return a17;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        const v21 = f14(a12, v7);
FuzzerInjectionPoint(20);
        v21 ?? v21;
FuzzerInjectionPoint(21);
        const v23 = f14(v8, v8);
FuzzerInjectionPoint(22);
        return v23 ?? v23;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    try { f10(v5, v7, v8); } catch (e) {}
FuzzerInjectionPoint(25);
    f10(Uint8Array, v5);
FuzzerInjectionPoint(26);
    f10(Uint8Array, v8);
FuzzerInjectionPoint(27);
    f10(f10, Uint8Array);
FuzzerInjectionPoint(28);
    %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(29);
    f10(v8, Uint8Array);
FuzzerInjectionPoint(30);
    v3 * v3;
FuzzerInjectionPoint(31);
    return f0;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f0();
FuzzerInjectionPoint(34);
f0(f0);
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(36);
f0(f0);
FuzzerInjectionPoint(37);
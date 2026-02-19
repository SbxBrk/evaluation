
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(2, 2);
FuzzerInjectionPoint(3);
function f6(a7, a8) {
FuzzerInjectionPoint(4);
    return {};
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f6();
FuzzerInjectionPoint(7);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(8);
    a13 ?? a13;
FuzzerInjectionPoint(9);
    function f16() {
FuzzerInjectionPoint(10);
        return { 257: f16 };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v19 = new Uint16Array();
FuzzerInjectionPoint(13);
    const v20 = v19.keys;
FuzzerInjectionPoint(14);
    class C21 {

        #n(a23, a24) {
FuzzerInjectionPoint(16);
        }

    }
FuzzerInjectionPoint(18);
    let v25;
FuzzerInjectionPoint(19);
    try { v25 = v20(f16, a14); } catch (e) {}
FuzzerInjectionPoint(20);
    const v27 = Symbol.name;
FuzzerInjectionPoint(21);
    v27 == v27;
FuzzerInjectionPoint(22);
    const v29 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(23);
    try { v29.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(24);
    let {...v31} = v10;
FuzzerInjectionPoint(25);
    v10.d = a14;
FuzzerInjectionPoint(26);
    [Uint32Array,v5,[2,Float64Array,v1,a14]];
FuzzerInjectionPoint(27);
    [f16,v29,v1];
FuzzerInjectionPoint(28);
    try { v20.setDate(v25); } catch (e) {}
FuzzerInjectionPoint(29);
    v31.c = a12;
FuzzerInjectionPoint(30);
    let v36 = v31.c;
FuzzerInjectionPoint(31);
    v36++;
FuzzerInjectionPoint(32);
    return v10;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f11(f11());
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(36);
f11();
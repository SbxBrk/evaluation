
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array(Uint32Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v1, 2, 7);
FuzzerInjectionPoint(3);
const v7 = {};
FuzzerInjectionPoint(4);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
    const v12 = a9 ?? a9;
FuzzerInjectionPoint(6);
    const v13 = a10 ?? a10;
FuzzerInjectionPoint(7);
    const v14 = v13 ?? v13;
FuzzerInjectionPoint(8);
    v14 ?? v14;
FuzzerInjectionPoint(9);
    const v16 = a10 ?? a10;
FuzzerInjectionPoint(10);
    function f17() {
FuzzerInjectionPoint(11);
        return a10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v19 = new Uint16Array(v6, v16);
FuzzerInjectionPoint(14);
    const v20 = v19.keys;
FuzzerInjectionPoint(15);
    let v21;
FuzzerInjectionPoint(16);
    try { v21 = v20(v20, v13); } catch (e) {}
FuzzerInjectionPoint(17);
    v21 ?? v21;
FuzzerInjectionPoint(18);
    class C23 {

    }
FuzzerInjectionPoint(20);
    const v24 = new C23();
FuzzerInjectionPoint(21);
    const v25 = v24.constructor;
FuzzerInjectionPoint(22);
    let v26;
FuzzerInjectionPoint(23);
    try { v26 = v25(v6, v21, v24); } catch (e) {}
FuzzerInjectionPoint(24);
    v26 ?? v26;
FuzzerInjectionPoint(25);
    let v28;
FuzzerInjectionPoint(26);
    try { v28 = v20(f17); } catch (e) {}
FuzzerInjectionPoint(27);
    const v30 = Symbol.name;
FuzzerInjectionPoint(28);
    let v31;
FuzzerInjectionPoint(29);
    try { v31 = Symbol(v30, a11, 7, Float64Array, 2); } catch (e) {}
FuzzerInjectionPoint(30);
    const v32 = v31.description;
FuzzerInjectionPoint(31);
    v32[0] = v32;
FuzzerInjectionPoint(32);
    const v33 = %WasmArray();
FuzzerInjectionPoint(33);
    const v34 = v1.slice();
FuzzerInjectionPoint(34);
    const v35 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(35);
    let v36;
FuzzerInjectionPoint(36);
    try { v36 = v35.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(37);
    v36 ?? v36;
FuzzerInjectionPoint(38);
    let {...v38} = v7;
FuzzerInjectionPoint(39);
    v7.d = a11;
FuzzerInjectionPoint(40);
    const v39 = [v31,v31,v31,v31];
FuzzerInjectionPoint(41);
    try {
FuzzerInjectionPoint(42);
    } catch(e40) {
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const v41 = [Uint32Array,v6,v39];
FuzzerInjectionPoint(45);
    v41.slice(v12);
FuzzerInjectionPoint(46);
    v41.copyWithin(v34);
FuzzerInjectionPoint(47);
    const v44 = v41[1];
FuzzerInjectionPoint(48);
    v44.lastIndexOf(v28);
FuzzerInjectionPoint(49);
    let v46;
FuzzerInjectionPoint(50);
    try { v46 = v20.setDate(v44); } catch (e) {}
FuzzerInjectionPoint(51);
    v46 ?? v46;
FuzzerInjectionPoint(52);
    v38.c = a9;
FuzzerInjectionPoint(53);
    v38.c;
FuzzerInjectionPoint(54);
    return v7;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f8(Uint8Array);
FuzzerInjectionPoint(57);
const v50 = f8();
FuzzerInjectionPoint(58);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(59);
f8(v50, v7, v6);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array();
FuzzerInjectionPoint(3);
const v6 = {};
FuzzerInjectionPoint(4);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
    a9 ?? a9;
FuzzerInjectionPoint(6);
    const v12 = a10 ?? a10;
FuzzerInjectionPoint(7);
    a9 ?? a9;
FuzzerInjectionPoint(8);
    function f14() {
FuzzerInjectionPoint(9);
        const v15 = { 257: f14 };
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v17 = new Uint16Array(v1, a8, v12);
FuzzerInjectionPoint(12);
    v17.d = v17;
FuzzerInjectionPoint(13);
    class C18 {

        #n(a20, a21) {
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
    C18.prototype = C18;
FuzzerInjectionPoint(18);
    let v22;
FuzzerInjectionPoint(19);
    try { v22 = v17(f14); } catch (e) {}
FuzzerInjectionPoint(20);
    const v24 = Symbol.name;
FuzzerInjectionPoint(21);
    try { v24.substring(v24, a9); } catch (e) {}
FuzzerInjectionPoint(22);
    v24 == v24;
FuzzerInjectionPoint(23);
    const v27 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(24);
    try { v27.every(Symbol); } catch (e) {}
FuzzerInjectionPoint(25);
    try { v27.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(26);
    let {...v30} = v6;
FuzzerInjectionPoint(27);
    v6.d = a10;
FuzzerInjectionPoint(28);
    [Uint32Array,v5,[2,Float64Array,v1,a10]];
FuzzerInjectionPoint(29);
    const v33 = [f14,v27,v1];
FuzzerInjectionPoint(30);
    try { v33.flat(); } catch (e) {}
FuzzerInjectionPoint(31);
    let v35;
FuzzerInjectionPoint(32);
    try { v35 = v17.setDate(v22); } catch (e) {}
FuzzerInjectionPoint(33);
    v35 ?? v35;
FuzzerInjectionPoint(34);
    v30.c = a8;
FuzzerInjectionPoint(35);
    let v37 = v30++;
FuzzerInjectionPoint(36);
    v37--;
FuzzerInjectionPoint(37);
    return a9;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f7(v5, v6, f7);
FuzzerInjectionPoint(40);
f7();
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(42);
f7(v1, f7, 2);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array();
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v2, 2, 2);
FuzzerInjectionPoint(3);
const v7 = {};
FuzzerInjectionPoint(4);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
    a10 ?? a10;
FuzzerInjectionPoint(6);
    const v13 = a11 ?? a11;
FuzzerInjectionPoint(7);
    a10 ?? a10;
FuzzerInjectionPoint(8);
    function f15() {
FuzzerInjectionPoint(9);
        const v16 = { 257: f15 };
FuzzerInjectionPoint(10);
        return v7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v18 = new Uint16Array(v2, a9, v13);
FuzzerInjectionPoint(13);
    v18[1] = v18;
FuzzerInjectionPoint(14);
    v18.d = v18;
FuzzerInjectionPoint(15);
    class C19 {

        #n(a21, a22) {
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    C19.prototype = C19;
FuzzerInjectionPoint(20);
    let v23;
FuzzerInjectionPoint(21);
    try { v23 = v18(f15); } catch (e) {}
FuzzerInjectionPoint(22);
    v23 ?? v23;
FuzzerInjectionPoint(23);
    const v26 = Symbol.name;
FuzzerInjectionPoint(24);
    let v27;
FuzzerInjectionPoint(25);
    try { v27 = v26.substring(); } catch (e) {}
FuzzerInjectionPoint(26);
    try { v27.sup(); } catch (e) {}
FuzzerInjectionPoint(27);
    const v29 = v26 == v26;
FuzzerInjectionPoint(28);
    v29 && v29;
FuzzerInjectionPoint(29);
    const v31 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(30);
    v31[3];
FuzzerInjectionPoint(31);
    let v33;
FuzzerInjectionPoint(32);
    try { v33 = v31.every(Symbol); } catch (e) {}
FuzzerInjectionPoint(33);
    v33 && v33;
FuzzerInjectionPoint(34);
    try { v31.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(35);
    let {...v36} = v7;
FuzzerInjectionPoint(36);
    v36.f = v36;
FuzzerInjectionPoint(37);
    v7.d = a11;
FuzzerInjectionPoint(38);
    const v38 = [Uint32Array,v6,[2,Float64Array,v2,a11]];
FuzzerInjectionPoint(39);
    try { v38.concat(2.61147802413255); } catch (e) {}
FuzzerInjectionPoint(40);
    const v40 = [f15,v31,v2];
FuzzerInjectionPoint(41);
    let v41;
FuzzerInjectionPoint(42);
    try { v41 = v40.flat(); } catch (e) {}
FuzzerInjectionPoint(43);
    try { v41.slice(v41, v26); } catch (e) {}
FuzzerInjectionPoint(44);
    let v43;
FuzzerInjectionPoint(45);
    try { v43 = v18.setDate(v23); } catch (e) {}
FuzzerInjectionPoint(46);
    v43 ?? v43;
FuzzerInjectionPoint(47);
    v36.c = a9;
FuzzerInjectionPoint(48);
    let v45 = v36++;
FuzzerInjectionPoint(49);
    let v46 = v45--;
FuzzerInjectionPoint(50);
    v46++;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f8(Float64Array, Uint32Array, v2);
FuzzerInjectionPoint(53);
f8(v6, f8, v7);
FuzzerInjectionPoint(54);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(55);
f8();
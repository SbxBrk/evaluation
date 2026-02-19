
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(256);
FuzzerInjectionPoint(2);
const v5 = BigInt64Array.length;
FuzzerInjectionPoint(3);
const v6 = new BigInt64Array(129);
FuzzerInjectionPoint(4);
const v7 = v6?.constructor;
FuzzerInjectionPoint(5);
try { new v7(256, Float64Array, v2); } catch (e) {}
FuzzerInjectionPoint(6);
const v11 = new Uint32Array(1000);
FuzzerInjectionPoint(7);
try { v11.map(Float64Array); } catch (e) {}
FuzzerInjectionPoint(8);
[-256,236065840,4,1073741825,1,4096,16,-4294967296,-58123,-1024];
FuzzerInjectionPoint(9);
const v14 = [-2147483649,10,128,0,-9007199254740990,-3,4,-1398681169,-65537];
FuzzerInjectionPoint(10);
const v15 = [-4294967297,-65535];
FuzzerInjectionPoint(11);
try { v7(v5, ...v6, ...v15, ...v14, ...v11); } catch (e) {}
FuzzerInjectionPoint(12);
const v17 = %WasmArray();
FuzzerInjectionPoint(13);
[-2054346745,9,-65536,536870888,1153419167,-4,-268435456,268435440,-4294967295,-1];
FuzzerInjectionPoint(14);
const v19 = [-671837870];
FuzzerInjectionPoint(15);
[268435456,536870887,10,-889758798,-15,-6868,-12913170];
FuzzerInjectionPoint(16);
try { v15.keys(); } catch (e) {}
FuzzerInjectionPoint(17);
function f24() {
FuzzerInjectionPoint(18);
    const v25 = [-1.7976931348623157e+308,3.9057291015670597,-2.0,8.967077158478727,-372963.5471694883,-1000000.0,-953.4816129683481,-510052.8882779016,1000000000000.0,-0.8199139420072488];
FuzzerInjectionPoint(19);
    let v26;
FuzzerInjectionPoint(20);
    try { v26 = v25.slice(v2, v2); } catch (e) {}
FuzzerInjectionPoint(21);
    const v27 = v25[2];
FuzzerInjectionPoint(22);
    class C28 {

    }
FuzzerInjectionPoint(24);
    function f29() {
FuzzerInjectionPoint(25);
        new Uint8ClampedArray(1);
FuzzerInjectionPoint(26);
        return C28;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f29();
FuzzerInjectionPoint(29);
    %OptimizeMaglevOnNextCall(f29);
FuzzerInjectionPoint(30);
    try { v27.toString(v26, v14, v17, v26, v19); } catch (e) {}
FuzzerInjectionPoint(31);
    v2.byteOffset;
FuzzerInjectionPoint(32);
    Math.min(-35634);
FuzzerInjectionPoint(33);
    const v40 = -35634 && (v27 / -35634);
FuzzerInjectionPoint(34);
    const v41 = f29();
FuzzerInjectionPoint(35);
    v27 === v27;
FuzzerInjectionPoint(36);
    v27 >> -38163;
FuzzerInjectionPoint(37);
    v41[v40];
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f24();
FuzzerInjectionPoint(40);
f24();
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(42);
f24();
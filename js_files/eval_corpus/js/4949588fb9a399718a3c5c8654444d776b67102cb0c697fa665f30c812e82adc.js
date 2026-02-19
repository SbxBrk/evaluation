
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(129);
FuzzerInjectionPoint(2);
128 % 128;
FuzzerInjectionPoint(3);
const v5 = 128 && 128;
FuzzerInjectionPoint(4);
v5 & v5;
FuzzerInjectionPoint(5);
v5 != v5;
FuzzerInjectionPoint(6);
let v9 = Float64Array.length;
FuzzerInjectionPoint(7);
v9--;
FuzzerInjectionPoint(8);
const v11 = new Float64Array(128);
FuzzerInjectionPoint(9);
const v14 = new BigInt64Array(4);
FuzzerInjectionPoint(10);
try { v14.slice(v5, Float64Array); } catch (e) {}
FuzzerInjectionPoint(11);
const v16 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(12);
let v17;
FuzzerInjectionPoint(13);
try { v17 = v16.findLastIndex(v11); } catch (e) {}
FuzzerInjectionPoint(14);
v17 ?? v17;
FuzzerInjectionPoint(15);
const v19 = [952465.3911457958,1e-15,0.6814294952479815,-2.0,-939.7627223374459,1.0153169574399944e+308,-981.8504500169121,-4.017155264412988];
FuzzerInjectionPoint(16);
v19[442140007] = v19;
FuzzerInjectionPoint(17);
const v20 = [9.755888885286828e+307,-925.2141345143987,945.4397517199668,-783277.0365393525,-0.0,1000.0,0.9012331989348492,0.7429921202441485,0.6380389292313801];
FuzzerInjectionPoint(18);
v20[7] = v20;
FuzzerInjectionPoint(19);
0.876497329080581 - 0.876497329080581;
FuzzerInjectionPoint(20);
5.0 != 5.0;
FuzzerInjectionPoint(21);
function f26() {
FuzzerInjectionPoint(22);
    const v27 = [536870912,4];
FuzzerInjectionPoint(23);
    try { v27.keys(); } catch (e) {}
FuzzerInjectionPoint(24);
    for (let [i34, i35] = (() => {
FuzzerInjectionPoint(25);
            0 >>> 0;
FuzzerInjectionPoint(26);
            0 !== 0;
FuzzerInjectionPoint(27);
            10 ^ 10;
FuzzerInjectionPoint(28);
            return [0, 10];
FuzzerInjectionPoint(29);
        })();

        (() => {
FuzzerInjectionPoint(31);
            i35 + i35;
FuzzerInjectionPoint(32);
            i35 + i35;
FuzzerInjectionPoint(33);
            i35 !== i35;
FuzzerInjectionPoint(34);
            const v39 = i34 && i34;
FuzzerInjectionPoint(35);
            v39 || v39;
FuzzerInjectionPoint(36);
            i34 && i34;
FuzzerInjectionPoint(37);
            return i34;
FuzzerInjectionPoint(38);
        })();

        ) {
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    const v46 = v27[7];
FuzzerInjectionPoint(42);
    const v47 = v46 ?? v46;
FuzzerInjectionPoint(43);
    v47 ?? v47;
FuzzerInjectionPoint(44);
    const v49 = v46 ?? v46;
FuzzerInjectionPoint(45);
    const v50 = v49 << v49;
FuzzerInjectionPoint(46);
    v50 / v50;
FuzzerInjectionPoint(47);
    v50 + v50;
FuzzerInjectionPoint(48);
    return f26;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f26.d = f26;
FuzzerInjectionPoint(51);
f26();
FuzzerInjectionPoint(52);
f26();
FuzzerInjectionPoint(53);
%OptimizeMaglevOnNextCall(f26);
FuzzerInjectionPoint(54);
const v55 = f26();
FuzzerInjectionPoint(55);
v55.length = v55;
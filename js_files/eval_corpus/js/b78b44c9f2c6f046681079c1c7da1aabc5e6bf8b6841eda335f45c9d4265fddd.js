
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 128 && 128;
FuzzerInjectionPoint(2);
Float64Array.length;
FuzzerInjectionPoint(3);
const v4 = new Float64Array(128);
FuzzerInjectionPoint(4);
const v7 = new BigInt64Array(4);
FuzzerInjectionPoint(5);
v7.slice(v1, Float64Array);
FuzzerInjectionPoint(6);
const v9 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(7);
try { v9.findLastIndex(v4); } catch (e) {}
FuzzerInjectionPoint(8);
const v11 = [952465.3911457958,1e-15,0.6814294952479815,-2.0,-939.7627223374459,1.0153169574399944e+308,-981.8504500169121,-4.017155264412988];
FuzzerInjectionPoint(9);
v11[442140007] = v11;
FuzzerInjectionPoint(10);
const v12 = [9.755888885286828e+307,-925.2141345143987,945.4397517199668,-783277.0365393525,-0.0,1000.0,0.9012331989348492,0.7429921202441485,0.6380389292313801];
FuzzerInjectionPoint(11);
v12[7] = v12;
FuzzerInjectionPoint(12);
0.876497329080581 - 0.876497329080581;
FuzzerInjectionPoint(13);
function f17() {
FuzzerInjectionPoint(14);
    const v18 = [536870912,4];
FuzzerInjectionPoint(15);
    for (let [i24, i25] = (() => {
FuzzerInjectionPoint(16);
            0 >>> 0;
FuzzerInjectionPoint(17);
            0 !== 0;
FuzzerInjectionPoint(18);
            10 ^ 10;
FuzzerInjectionPoint(19);
            return [0, 10];
FuzzerInjectionPoint(20);
        })();

        (() => {
FuzzerInjectionPoint(22);
            const v26 = i25 % i25;
FuzzerInjectionPoint(23);
            v26 + v26;
FuzzerInjectionPoint(24);
            i25 !== i25;
FuzzerInjectionPoint(25);
            const v29 = i24 !== i24;
FuzzerInjectionPoint(26);
            const v30 = v29 && v29;
FuzzerInjectionPoint(27);
            v30 || v30;
FuzzerInjectionPoint(28);
            v29 && v29;
FuzzerInjectionPoint(29);
            return i24;
FuzzerInjectionPoint(30);
        })();

        ) {
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v37 = v18[7];
FuzzerInjectionPoint(34);
    v37 ?? v37;
FuzzerInjectionPoint(35);
    const v39 = v37 ?? v37;
FuzzerInjectionPoint(36);
    const v40 = v39 << v39;
FuzzerInjectionPoint(37);
    v40 + v40;
FuzzerInjectionPoint(38);
    return f17;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f17();
FuzzerInjectionPoint(41);
f17();
FuzzerInjectionPoint(42);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(43);
f17();
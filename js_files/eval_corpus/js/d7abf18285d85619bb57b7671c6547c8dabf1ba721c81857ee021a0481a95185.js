
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(129);
FuzzerInjectionPoint(2);
128 >>> 128;
FuzzerInjectionPoint(3);
new Float64Array(128);
FuzzerInjectionPoint(4);
new BigInt64Array(4);
FuzzerInjectionPoint(5);
[-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(6);
const v11 = [952465.3911457958,1e-15,0.6814294952479815,-2.0,-939.7627223374459,1.0153169574399944e+308,-981.8504500169121,-4.017155264412988];
FuzzerInjectionPoint(7);
v11[4] = v11;
FuzzerInjectionPoint(8);
[-Infinity,3.734159502237114e+307,1.0,0.49316122469287293,-314.3104984344171];
FuzzerInjectionPoint(9);
0.876497329080581 - 0.876497329080581;
FuzzerInjectionPoint(10);
function f17() {
FuzzerInjectionPoint(11);
    const v18 = [536870912,4];
FuzzerInjectionPoint(12);
    for (let [i24, i25] = (() => {
FuzzerInjectionPoint(13);
            0 >>> 0;
FuzzerInjectionPoint(14);
            0 !== 0;
FuzzerInjectionPoint(15);
            10 ^ 10;
FuzzerInjectionPoint(16);
            return [0, 10];
FuzzerInjectionPoint(17);
        })();

        (() => {
FuzzerInjectionPoint(19);
            i25 % i25;
FuzzerInjectionPoint(20);
            i25 !== i25;
FuzzerInjectionPoint(21);
            const v28 = i24 !== i24;
FuzzerInjectionPoint(22);
            v28 && v28;
FuzzerInjectionPoint(23);
            v28 && v28;
FuzzerInjectionPoint(24);
            return i24;
FuzzerInjectionPoint(25);
        })();

        ) {
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    const v35 = v18[7];
FuzzerInjectionPoint(29);
    const v36 = v35 ?? v35;
FuzzerInjectionPoint(30);
    v36 ?? v36;
FuzzerInjectionPoint(31);
    return f17;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f17();
FuzzerInjectionPoint(34);
f17();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(36);
f17();
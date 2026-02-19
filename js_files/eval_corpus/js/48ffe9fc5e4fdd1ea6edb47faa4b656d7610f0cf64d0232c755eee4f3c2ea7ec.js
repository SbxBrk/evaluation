
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array();
FuzzerInjectionPoint(2);
const v5 = [1694146963,6,15,9,-9];
FuzzerInjectionPoint(3);
[7,-25823];
FuzzerInjectionPoint(4);
[[7,0,-1,-9007199254740990],[],v5,v5];
FuzzerInjectionPoint(5);
try { Float32Array.toReversed(); } catch (e) {}
FuzzerInjectionPoint(6);
new BigInt64Array();
FuzzerInjectionPoint(7);
const v16 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(8);
try { v16.toSorted(); } catch (e) {}
FuzzerInjectionPoint(9);
const v18 = [952465.3911457958,1e-15,0.6814294952479815,-2.0,-939.7627223374459,1.0153169574399944e+308,-981.8504500169121,-4.017155264412988];
FuzzerInjectionPoint(10);
v18[4] = v18;
FuzzerInjectionPoint(11);
([-Infinity,3.734159502237114e+307,1.0,0.49316122469287293,-314.3104984344171])[4];
FuzzerInjectionPoint(12);
function f22() {
FuzzerInjectionPoint(13);
    const v23 = [536870912,4];
FuzzerInjectionPoint(14);
    for (let [i28, i29] = (() => {
FuzzerInjectionPoint(15);
            0 >>> 0;
FuzzerInjectionPoint(16);
            128 !== 0;
FuzzerInjectionPoint(17);
            return [0, 10];
FuzzerInjectionPoint(18);
        })();

        i29 << i29, i29 % i29, !i29, i28 !== i28, i28;

        ) {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    v23 ?? v23;
FuzzerInjectionPoint(23);
    return f22;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f22();
FuzzerInjectionPoint(26);
f22();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(28);
f22();
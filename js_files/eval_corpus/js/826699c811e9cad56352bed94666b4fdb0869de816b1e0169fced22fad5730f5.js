
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(3084);
FuzzerInjectionPoint(2);
let v3 = 10;
FuzzerInjectionPoint(3);
v3--;
FuzzerInjectionPoint(4);
try { new Uint32Array(Uint16Array, 3084, v3); } catch (e) {}
FuzzerInjectionPoint(5);
new Uint32Array(v3);
FuzzerInjectionPoint(6);
new Float32Array(512);
FuzzerInjectionPoint(7);
[-81076.51382395113];
FuzzerInjectionPoint(8);
[1.04656237948604e+308,9.854704541244757,-5.0,-366.8528649770167,0.5749922023505811,-4.7205394102286125,802477.1144020767,5.0,-700796.581749054,1000000000000.0];
FuzzerInjectionPoint(9);
[-5.819305234056149,-5.144680792612496e+307,1.6410210201015509e+308,1.7272144716723338e+308,-964.6626942301259,175.2007016625314,-2.0];
FuzzerInjectionPoint(10);
const v15 = -9223372036854775808n | -9223372036854775808n;
FuzzerInjectionPoint(11);
v15 << v15;
FuzzerInjectionPoint(12);
Float32Array.length;
FuzzerInjectionPoint(13);
class C20 extends Date {

}
FuzzerInjectionPoint(15);
function f21() {
FuzzerInjectionPoint(16);
    class C24 {

        static [1.5554632819502635e+308] = 1.5554632819502635e+308;

    }
FuzzerInjectionPoint(19);
    try { new C24(); } catch (e) {}
FuzzerInjectionPoint(20);
    class C26 {

    }
FuzzerInjectionPoint(22);
    C26.length = C26;
FuzzerInjectionPoint(23);
    const v27 = -820951.1312244651 instanceof C26;
FuzzerInjectionPoint(24);
    C20 = Float32Array;
FuzzerInjectionPoint(25);
    return v27;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v28 = f21();
FuzzerInjectionPoint(28);
v28 && v28;
FuzzerInjectionPoint(29);
f21();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(31);
f21();
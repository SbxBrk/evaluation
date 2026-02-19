
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[35523,15,-12,268435440,31623,-13,65535,44364];
FuzzerInjectionPoint(2);
[-13828,-2,-30639,-9495,-1018541693,65537,23960,4,6];
FuzzerInjectionPoint(3);
[-4096,0];
FuzzerInjectionPoint(4);
let v3 = -2147483647n;
FuzzerInjectionPoint(5);
v3--;
FuzzerInjectionPoint(6);
let v6 = -8n;
FuzzerInjectionPoint(7);
v6--;
FuzzerInjectionPoint(8);
const t6 = "NEGATIVE_INFINITY";
FuzzerInjectionPoint(9);
t6[15] = "NEGATIVE_INFINITY";
FuzzerInjectionPoint(10);
("bigint")[4];
FuzzerInjectionPoint(11);
try { ("129").substring("bigint", "129"); } catch (e) {}
FuzzerInjectionPoint(12);
let v20;
FuzzerInjectionPoint(13);
try { v20 = new Uint32Array("NEGATIVE_INFINITY", v3, "bigint"); } catch (e) {}
FuzzerInjectionPoint(14);
v20.b = v20;
FuzzerInjectionPoint(15);
try { Float32Array(Float32Array, Uint32Array, Float32Array); } catch (e) {}
FuzzerInjectionPoint(16);
const v24 = new Float32Array(Uint32Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(17);
try { v24.every("-9007199254740990"); } catch (e) {}
FuzzerInjectionPoint(18);
v24[2] = v24;
FuzzerInjectionPoint(19);
const v26 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(20);
v26.e = v26;
FuzzerInjectionPoint(21);
Float32Array.e = Float32Array;
FuzzerInjectionPoint(22);
function f29() {
FuzzerInjectionPoint(23);
    const v30 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(24);
    for (let v31 = 0; v31 < 5; v31++) {
FuzzerInjectionPoint(25);
        v31 & v31;
FuzzerInjectionPoint(26);
        const v33 = v30[v31];
FuzzerInjectionPoint(27);
        v33 - v33;
FuzzerInjectionPoint(28);
        v33 >> v33;
FuzzerInjectionPoint(29);
        v33 != v33;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    return Float32Array;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
let v37;
FuzzerInjectionPoint(34);
try { v37 = new f29(); } catch (e) {}
FuzzerInjectionPoint(35);
v37.name;
FuzzerInjectionPoint(36);
const v39 = f29();
FuzzerInjectionPoint(37);
try { new v39(-484045036n, -484045036n, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(38);
const v41 = f29();
FuzzerInjectionPoint(39);
v41.prototype = v41;
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f29);
FuzzerInjectionPoint(41);
f29();
FuzzerInjectionPoint(42);
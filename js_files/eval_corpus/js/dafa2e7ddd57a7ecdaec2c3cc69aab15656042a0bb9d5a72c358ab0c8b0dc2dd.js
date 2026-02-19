
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

for (let v1 = 0; v1 < 25; v1++) {

    const v2 = [1.9415470184845791,4.0,1000.0,-4.0,1000.0,-1.0,-52111.12740318,Infinity,1.4259183765595812e+308,0.6980793122527034];

    function f6(a7) {

        v2.shift();

        v2.length *= 5;

    }

    Float32Array[Symbol.toPrimitive] = f6;

    function f11(a12) {

        const v13 = { [Float32Array]: Uint8Array };

        class C14 {

        }

        function f15() {

            let v16 = WebAssembly.JSTag;

            return v16;

        }

        f15().type();

        f15();

    }

    f11();

    f11();

    f11();

}

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.335655192926403,-2.0,NaN,0.7569128903439536,5.0,-1.7976931348623157e+308,-9.577516358723027,-8.377131504295406,-0.0];

let v1 = 0;

function f3(a4) {

    function f5(a6) {

        function f7(a8, a9, a10) {

            const v11 = !a8;

            v11 || v11;

            return f7;

        }

        f7(f7);

        ({"e":v1,"f":a6,} = f5);

        try { Symbol.keyFor(); } catch (e) {}

        const v17 = {

            get a() {

                return f5;

            },

        };

        v17.c = Int16Array;

        v17.c = v17;

        const v18 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];

        [v18,v0,[v18]];

        return a4;

    }

    return Symbol;

}

new Worker(f3, { type: "function" });